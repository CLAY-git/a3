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
		}}, field:{name:'fyj_order_plan__fyj_auditing',type:'string'}},
	{col:{header:'计划单号', width:162, sortable:true}, field:{name:'fyj_order_plan__fyj_plan_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_order_plan__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_order_plan__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_order_plan__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:252, sortable:true, hidden:true}, field:{name:'fyj_order_plan__fyj_memo',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_order_plan__fyj_audit_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_plan__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_plan__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_plan__fyj_plan_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_order_plan'
	};
	
	
	config.eventcfg = {
    reloadMaterialPlan: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
        
		var fyj_plan_id = records[0].get('fyj_order_plan__fyj_plan_id');
        var params = 'funid=fyj_order_plan&fyj_plan_id='+ fyj_plan_id +'&pagetype=form&eventcode=reloadMaterialPlan';

        var endcall = function(data) {
			//重新加载数据
			var fyj_plan_id = data.fyj_plan_id;
            if(fyj_plan_id&&fyj_plan_id.length>0){
                var nodeId='fyj_material_plan';
                var pageParam = {
                    pageType: 'grid', 
                    whereSql: 'fyj_material_plan.fyj_plan_id = ?',
                    whereValue: fyj_plan_id,
                    whereType: 'string',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
	    //发送请求
		Request.postRequest(params, endcall);
       	
	}
}
		
	return new Jxstar.GridNode(config);
}