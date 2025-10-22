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
		}}, field:{name:'code_rule__fyj_auditing',type:'string'}},
	{col:{header:'方案编码', width:165, sortable:true}, field:{name:'code_rule__fyj_rule_code',type:'string'}},
	{col:{header:'方案名称', width:144, sortable:true}, field:{name:'code_rule__fyj_rule_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'code_rule__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'code_rule__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'code_rule__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:197, sortable:true}, field:{name:'code_rule__fyj_memo',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'code_rule__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'code_rule__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'code_rule__rule_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_code_rule'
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
            var params = 'funid=fyj_code_rule&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('code_rule__rule_id'); 
                var auditing = records[i].get('code_rule__fyj_auditing');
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
    }
}
		
	return new Jxstar.GridNode(config);
}