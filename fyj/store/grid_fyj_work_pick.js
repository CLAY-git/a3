Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_out_state = Jxstar.findComboData('fyj_out_state');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_work_pick__fyj_auditing',type:'string'}},
	{col:{header:'出库状态', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_out_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_out_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_out_state.length; i++) {
				if (Datafyj_out_state[i][0] == value)
					return Datafyj_out_state[i][1];
			}
		}}, field:{name:'fyj_work_pick__fyj_out_state',type:'string'}},
	{col:{header:'领用单号', width:170, sortable:true}, field:{name:'fyj_work_pick__fyj_pick_code',type:'string'}},
	{col:{header:'生产单号', width:149, sortable:true, hidden:true}, field:{name:'fyj_work_pick__fyj_work_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_work_pick__fyj_house_name',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_work_pick__fyj_sales_user',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_pick__fyj_total_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_work_pick__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_pick__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:124, sortable:true}, field:{name:'fyj_work_pick__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:287, sortable:true}, field:{name:'fyj_work_pick__fyj_memo',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_edit_deptid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_house_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_pick_id',type:'string'}},
	{col:{header:'生产单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick__fyj_work_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_pick__fyj_modify_date',type:'date'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick__fyj_is_plan',type:'string'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_pick__fyj_audit_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_pick__fyj_before_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_pick'
	};
	
	
	config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_work_pick&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_work_pick__fyj_pick_id'); 
                var auditing = records[i].get('fyj_work_pick__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    },
	createPickApply: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_pick_id = records[0].get('fyj_work_pick__fyj_pick_id');
       	var endcall = function(data) {
           var nodeId='fyj_product_pick_apply';
            var pageParam = {
                pageType: 'form', 
                whereSql: 'fyj_src_id = ?',
                whereValue: fyj_pick_id,
                whereType: "string",
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
       	};
        //发送请求
        var params = 'funid=fyj_work_pick&eventcode=createPickApply&keyid='+fyj_pick_id;
        var auditing = records[0].get('fyj_work_pick__fyj_auditing');
        if(auditing!='1'&&auditing!='3'){
            JxHint.alert(jx.project.tip30);//该单据未提交，不能执行
            return ;
        }
        Request.postRequest(params, endcall);  
    },
    showPickApply: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var out_id = records[0].get('fyj_work_pick__fyj_pick_id'); 
        var nodeId='fyj_product_pick_apply';
        var pageParam = {
            pageType: 'form', 
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPick: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var out_id = records[0].get('fyj_work_pick__fyj_pick_id'); 
        var nodeId='fyj_product_pick';
        var pageParam = {
            pageType: 'form', 
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickOut: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var out_id = records[0].get('fyj_work_pick__fyj_pick_id'); 
        var nodeId='fyj_product_pick_out';
        var pageParam = {
            pageType: 'form', 
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_work_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=1';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_work_pick__fyj_pick_id');
		}
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_work_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=2';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_work_pick__fyj_pick_id');
		}
        Request.postRequest(params, null);
    }
}
		
	return new Jxstar.GridNode(config);
}