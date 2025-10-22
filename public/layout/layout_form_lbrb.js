/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */
  
/**
 * 面料组档案采用的布局，Form页面上改成中间区域是表单，东边是两个明细列表，南边是供应商列表。
 * 
 * @author TonyTan
 * @version 1.0, 2010-01-01
 */

Jxstar.currentPage = function(define, pageParam) {
	if (define == null) {
		JxHint.alert('layout_tree_main define param define is null!');
		return;
	}

	var funid = define.nodeid;
	var pkcol = define.pkcol;
	var title = define.nodetitle;

	//创建标准GridForm布局
	var tabGridForm = new Ext.TabPanel({
		border:false,
		closeAction:'close',
		activeTab:0,
		items:[{
			pagetype:'grid',
			title: title+'-'+jx.layout.grid,	//列表
			autoScroll:true,
			layout:'fit',
			border:false,
			iconCls:'tab_grid'
		}]
	});
	
	//处理审批页面类型
	var isCheck = (pageParam && pageParam.pageType && pageParam.pageType == 'check');
	if (isCheck) pageParam.pageType = 'chkgrid';

	//添加grid页面
	Jxstar.createPage(funid, 'gridpage', tabGridForm.getComponent(0), pageParam);

	//子功能
	var subfunid = define.subfunid;
	var formLayout = new Ext.Container({
		title:title+'-'+jx.layout.form,
		layout:'border',
		pagetype:'form',
		autoScroll:true,
		iconCls:'tab_form',
		border:false,
        defaults: {
            split: true // 支持用户拖放改变该区域的大小
        },
		items:[{ //表单
			region:'center',
			layout:'fit',
			id:funid+'_id',
			width:430,
			pagetype:'form',
			autoScroll:true,
			border:false
		},{
			region:'south',
			layout:'border',
			height:480,
			border:false,
			items:[{//供应商明细
			    margins:'5 5 5 5',
				title:Jxstar.findNode(subfunid).nodetitle,cls:'sub_panel' ,baseCls:'xs-panel', data:subfunid,
				region:'center',
				id:subfunid+'_id',
				layout:'fit',
				width:'55%',
				split:true,
				border:false
			},{//物料分组
			    margins:'5 5 5 5',
				title:Jxstar.findNode(Jxstar.findNode(subfunid).subfunid).nodetitle,cls:'sub_panel', baseCls:'xs-panel', data:Jxstar.findNode(subfunid).subfunid,
				region:'east',
				layout:'fit',
				id:subfunid.subfunid+'_id',
				width:'45%',
				split:true,
				border:false
			}]
		}]
	});
	//添加form页面
	var formpage = define.formpage;
	if (formpage != null && formpage.length > 0) {
		var newtab = tabGridForm.add(formLayout);
		
		var fpageType = isCheck ? 'chkform' : 'form';
		Jxstar.createPage(funid, 'formpage', formLayout.getComponent(0), {pageType:fpageType}); 
		var subParam = {pageType:'subgrid', parentNodeId:funid};
	
	   //固定分组
		var subpanel = formLayout.getComponent(1).getComponent(0);
		Jxstar.createPage(subfunid, 'gridpage', subpanel, subParam);
		//分组明细
		var subpane2 = formLayout.getComponent(1).getComponent(1);
		Jxstar.createPage(Jxstar.findNode(subfunid).subfunid, 'gridpage', subpane2, {pageType:'subgrid', parentNodeId:subfunid});
	}
	

	tabGridForm.on('beforetabchange', function(tabPanel, newTab, currentTab){
		//取列表
		var fgp = tabPanel.getComponent(0);
		if (fgp == null) return false;
		//tab打开时为空
		if (fgp.items == null) return true;
		var fgrid = fgp.getComponent(0);
		if (fgrid == null) return false;
		
		var pagetype = newTab.pagetype;
		if(pagetype == null) {
			pagetype = newTab.getComponent(0).pagetype;
		}
		var records = fgrid.getSelectionModel().getSelections();
		if (records.length == 0 && pagetype != 'grid') {
			//如果点击grid的新增按钮则可以打开form界面
			var form = newTab.getComponent(0).getComponent(0);
			if (pagetype != 'form'  || (pagetype == 'form' && form.getForm().srcEvent != 'create')) {
				JxHint.alert(jx.layout.selmain);	//'请选择一条主记录！'
				return false;
			}
		}
		if (records.length > 0) {//当前记录没有保存，不能操作
			var pkvalue = records[0].get(pkcol);
			if (Ext.isEmpty(pkvalue)) {
				JxHint.alert(jx.event.nosave);
				return false;
			}
		}
		
		var curPage = currentTab.getComponent(0);	
		//当前页面的页面类型
		var curpagetype = curPage.pagetype;
		if(curpagetype == 'form') {
			curPage = currentTab.getComponent(0).getComponent(0);
		}
		if (curPage != null && curPage.isXType('form') && curPage.getForm().isDirty()) {
			if (confirm(jx.layout.modify)) {	//'记录已被修改，是否需要先保存？'
				curPage.formNode.event.save();
				return false;
			}
		}
		
		return true;
	});

	tabGridForm.on('tabchange', function(tabPanel, activeTab){
		//取当前激活的Tab页面类型
		var pagetype = activeTab.pagetype;
		if(pagetype == null) {
			pagetype = activeTab.getComponent(0).pagetype;
		}
		//处理有些页面没有自动显示的问题
		activeTab.doLayout();
		//取主界面的功能列表
		var fgp = tabPanel.getComponent(0);
		if (fgp == null) return false;
		//tab打开时为空
		if (fgp.items == null) return false;
		var fgrid = fgp.getComponent(0);
		if (fgrid == null) return false;
		var curPage = activeTab.getComponent(0);
		if(pagetype == 'form') {
			curPage = activeTab.getComponent(0).getComponent(0);
		}
		if (curPage == null) return true;
		
		//聚焦当前页面，方便执行快捷键
		if (curPage.isXType('form')) {JxUtil.focusFirst(curPage);}
		if (curPage.isXType('grid')) {JxUtil.focusFirstRow(curPage);}
		
		//取选择记录的主键值
		var pkvalue = '';
		var records = fgrid.getSelectionModel().getSelections();
		if (records.length >= 1) {
			pkvalue = records[0].get(pkcol);
		} else {
			if ((pagetype != 'grid' && pagetype != 'form') || 
			    (pagetype == 'form' && curPage.getForm().srcEvent != 'create')) {
				JxHint.alert(jx.layout.selmain);	//'请选择一条主记录！'
				return false;
			}
		}
		
			//显示表单数据
			if (pagetype == 'form') {
				var fz = activeTab.getComponent(1).getComponent(0).getComponent(0); //固定分组
               console.log(fz);
				var fzx = activeTab.getComponent(1).getComponent(1).getComponent(0); //固定分组明细
				var form = curPage.getForm();
				if (form.srcEvent != 'create') {
					var record = records[0];
					form.myGrid = fgrid;
					form.myStore = fgrid.getStore();
					form.myRecord = record;
					form.loadRecord(record);
						//表单页面加载完毕加载子表页面
						var kid = form.myGrid.selectKeyId;//获取表单的主键
						fz.fkValue = kid;//固定分组表外键赋值表单主键
						//加载子表数据
						Jxstar.loadSubData(fz, kid);
						Jxstar.loadSubData(fzx, '');
						fzx.getStore().removeAll(); //清理缓存
						JxUtil.disCloudTool(fzx, true);
						//点击子表记录，显示子子明细表记录
						fz.on('rowclick', function(g, n, e){
                           
							var rgrid = g.getStore().getAt(n);
							if (rgrid == null) return false;
							//外键值
							var pkvalue = rgrid.get(Jxstar.findNode(subfunid).pkcol);
							//加载子表数据
							if(pkvalue==null || pkvalue.length<1)return; //防止新增主键没有值加载字表并且可以编辑
							 Jxstar.loadSubData(fzx, pkvalue);
                             
							 if(JxUtil.isDisableBtn(fz,'save_eg')){ //判断上级功能按钮是否可用
								  fzx.enable();//关闭阴影面积
								 JxUtil.disCloudTool(fzx, true);
							 }else{
								 fzx.enable();//关闭阴影面积
								 JxUtil.disCloudTool(fzx, false);
							 }
						});
						var disable = false;
						//如果主记录已提交，则明细表的按钮不能使用
						if (define.auditcol.length > 0) {
							var state = record.get(define.auditcol);
							if (state == null || state.length == 0) state = '0';
							disable = (state != '0' && state != '6');
							JxUtil.disCloudTool(fz, disable);
                            JxUtil.disCloudTool(fzx, disable);
							
						}
						
					}else{
					
						fz.fkValue = '';//固定分组表外键赋值表单主键
						Jxstar.loadSubData(fz, '');
						fzx.fkValue = '';
                        Jxstar.loadSubData(fzx, '');
					}
					//显示FORM时，执行初始化事件
					curPage.formNode.event.initForm();
					//清除打开form的来源事件
					delete form.srcEvent;
					fzx.getStore().removeAll(); //清理缓存
					JxUtil.disCloudTool(fzx, true);
					fz.on('rowclick', function(g, n, e){
                       
							var rgrid = g.getStore().getAt(n);
							if (rgrid == null) return false;
							//外键值
							var pkvalue = rgrid.get(Jxstar.findNode(subfunid).pkcol);
							if(pkvalue==null || pkvalue.length<1)return;
							//加载子表数据
							 Jxstar.loadSubData(fzx, pkvalue);
                        
							 if(JxUtil.isDisableBtn(fz,'save_eg')){ //判断上级功能按钮是否可用
								  fzx.enable();//关闭阴影面积
								 JxUtil.disCloudTool(fzx, true);
							 }else{
								 fzx.enable();//关闭阴影面积
								 JxUtil.disCloudTool(fzx, false);
							 }
						});
					
		}
		
	});
	
	//给tab切换添加快捷键
	JxUtil.tabAddKey(tabGridForm);

	return tabGridForm;
};