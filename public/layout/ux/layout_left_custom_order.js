/*!
 * Copyright 2011 Guangzhou Donghong Software Technology Inc.
 * Licensed under the www.jxstar.org
 */

/**
 * 左边显示主表、右边显示上下表格，上为主表、下为子表
 * 
 * @author TonyTan
 * @version 1.0, 2010-01-01
 */

Jxstar.currentPage = function(define, pageParam) {
	if (define == null) {
		JxHint.alert('layout_grid_lr define param define is null!');
		return;
	}
	var statu = false;
	define.isCloud = true;
	var funid = define.nodeid;
	var pageParam = {
		pageType: 'subeditgrid',
		parentNodeId: funid
	};

	//检查是否设置了子功能ID
	var subfunid = define.subfunid;
	/*if (Ext.isEmpty(subfunid)) {
		JxHint.alert('没有设置子功能，不能显示子功能数据！');
		return;
	}*/
	var sssubfunid = subfunid.split(",");
	//console.log(sssubfunid);
	//if (sssubfunid.length <= 1) {
	//	JxHint.alert('最少必须设置两个子子功能！');
	//	return;
	//}
	var arr = [];
	for (var i = 0; i < sssubfunid.length; i++) {
		var subdefine = Jxstar.findNode(sssubfunid[i]);
		//标签为云布局功能
		subdefine.isCloud = true;
		//把按钮显示在标题栏中
		if (subdefine.isCloud) {
			pageParam.showCall = function(page) {
				JxCloud.addTools(page);
				page.pageSize = 10; //每页显示10条记录
			};
		}
		var params = {
			title: subdefine.nodetitle,
			baseCls: 'xs-panel',
			data: sssubfunid[0],
			cls: 'tab_sub',
			pagetype: 'subgrid',
			region: 'center',
			layout: 'fit',
			hideCollapseTool: true //border:false
		};
		arr.push(params);
	}


	//创建左上下表格功能布局面板
	var funLayout = new Ext.Panel({
		border: false,
		layout: 'border',
		items: [{
			pagetype: 'grid',
			region: 'west',
			width: 470,
			layout: 'fit',
			split: true,
			border: false
		}, {
			pagetype: 'subgrid',
			region: 'center',
			layout: 'border',
			border: false,
			items: [{
				title: '',
				baseCls: 'iframe-panel',
				data: subfunid,
				cls: 'sub_panel',
				pagetype: 'iframe',
				region: 'north',
				height: 220,
				layout: 'fit',
				split: true,
				html: "<iframe id=\"ifmain2\" name=\"ifmain2\" width=\"100%\" height=\"100%\" scrolling=\"auto\" frameborder=\"0\" src=\"ordertracking/order-node.jsp\" ></iframe>",
				border: false
			}, {
				pagetype: 'subgrid',
				region: 'center',
				xtype: 'tabpanel',
				cls: 'sub_tab',
				activeTab: 0,
				deferredRender: false,
				border: false,
				anchor: '100%',
				height: 600,
				items: arr,
				//选择其他子表时要刷新数据
				listeners: {
					tabchange: function(tab, cmp) {
						var sgrid = cmp.getComponent(0);
						if (sgrid && sgrid.fkValue) {
							//tab.tabtooler.hide();
							Jxstar.loadSubData(sgrid, sgrid.fkValue);
						}
					},
					beforetabchange: function(t, newp, curp) {
						if (define.isCloud && newp.tabtooler && curp.tabtooler) {
							newp.tabtooler.hide();
							curp.tabtooler.hide();
						}
					}
				}
			}]
		}]
	});

	//创建主表数据页面
	Jxstar.createPage(funid, 'gridpage', funLayout.getComponent(0));
	//创建子表数据页面
	//Jxstar.createPage(subfunid, 'gridpage', funLayout.getComponent(1).getComponent(0), pageParam);
	for (var i = 0; i < sssubfunid.length; i++) {
		Jxstar.createPage(sssubfunid[i], 'gridpage', funLayout.getComponent(1).getComponent(1).getComponent(i), {
			pageType: 'subgrid',
			parentNodeId: funid
		});
	}
	//附加显示数据的事件
	var hd = function() {
		window.funLayout = funLayout;
		var gridm = funLayout.getComponent(0).getComponent(0); //左侧表格 主
		var subPanel = funLayout.getComponent(1);
		var grids = subPanel.getComponent(1).getComponent(0); //右下表格 孙
		var argrids = [];

		for (var j = 0; j < sssubfunid.length; j++) {
			argrids.push(subPanel.getComponent(1).getComponent(j).getComponent(0));
		}
		var selectRow = function(g) {
			g.getSelectionModel().selectFirstRow();
			g.fireEvent('rowclick', g, 0);
		};
		gridm.getStore().on('load', function(s) {
			//grids.getStore().removeAll();
			selectRow(gridm);
		});

		//点击主表记录，显示明细表记录
		gridm.on('rowclick', function(g, n, e) {
			var record = g.getStore().getAt(n);
			if (record == null) return false;
			var disable = false;
			//外键值
			var pkvalue = record.get(define.pkcol);
			//如果主记录已提交，则明细表的按钮不能使用
			if (define.auditcol.length > 0) {
				var state = record.get(define.auditcol);
				if (state == null || state.length == 0) state = '0';
				disable = (state != '0' && state != '6');
				statu = disable;
			}
			if (statu) {
				for (var j = 0; j < argrids.length; j++) {
					JxUtil.disCloudTool(argrids[j], statu);
					Jxstar.loadSubData(argrids[j], pkvalue);
				}
			} else {
				for (var j = 0; j < argrids.length; j++) {
					JxUtil.disCloudTool(argrids[j], statu);
					Jxstar.loadSubData(argrids[j], pkvalue);
				}
			}

			//外键值
			var pkvalue = record.get(define.pkcol);
			window.frames['ifmain2'].qrydatas(pkvalue);
		});
		selectRow(gridm);
	};
	//保证附加事件成功
	var callhd = function() {
		var gm = funLayout.getComponent(0).getComponent(0);
		if (gm) {
			hd();
		} else {
			JxUtil.delay(500, callhd);
		}
	};
	callhd();

	return funLayout;
}
