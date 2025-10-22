Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');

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
		}}, field:{name:'fyj_product_move__fyj_auditing',type:'string'}},
	{col:{header:'调拨单号', width:145, sortable:true}, field:{name:'fyj_product_move__fyj_move_code',type:'string'}},
	{col:{header:'出库仓库', width:139, sortable:true}, field:{name:'fyj_product_move__fyj_out_house_name',type:'string'}},
	{col:{header:'入库仓库', width:152, sortable:true}, field:{name:'fyj_product_move__fyj_in_house_name',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_product_move__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_move__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_move__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_move__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:276, sortable:true}, field:{name:'fyj_product_move__fyj_memo',type:'string'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_product_move__fyj_audit_date',type:'date'}},
	{col:{header:'入库仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_in_house_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_move_id',type:'string'}},
	{col:{header:'出库仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_out_house_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_edit_deptid',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_move__fyj_sales_userid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_move__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_move__fyj_modify_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_product_move__fyj_before_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_move'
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
            var params = 'funid=fyj_product_move&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_product_move__fyj_move_id'); 
                var auditing = records[i].get('fyj_product_move__fyj_auditing');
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
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_move_det&key_name=fyj_move_id&location_name=fyj_out_location_id&control_type=1';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_product_move__fyj_move_id');
		}
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_move_det&key_name=fyj_move_id&location_name=fyj_out_location_id&control_type=2';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_product_move__fyj_move_id');
		}
        Request.postRequest(params, null);
    }
}
		
	return new Jxstar.GridNode(config);
}