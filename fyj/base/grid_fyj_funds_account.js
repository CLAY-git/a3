Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_account_type = Jxstar.findComboData('fyj_account_type');
	var Dataaudit = Jxstar.findComboData('audit');

	var cols = [
	{col:{header:'*账号编码', width:259, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_funds_account__fyj_account_code',type:'string'}},
	{col:{header:'*账号名称', width:174, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_funds_account__fyj_account_name',type:'string'}},
	{col:{header:'*账号类型', width:100, sortable:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_account_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_account_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_account_type.length; i++) {
				if (Datafyj_account_type[i][0] == value)
					return Datafyj_account_type[i][1];
			}
		}}, field:{name:'fyj_funds_account__fyj_account_type',type:'string'}},
	{col:{header:'余额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_funds_account__fyj_balance',type:'float'}},
	{col:{header:'状态', width:100, sortable:true, defaultval:'0', align:'center',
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
		}}, field:{name:'fyj_funds_account__fyj_auditing',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_funds_account__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_funds_account__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_funds_account__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:188, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_funds_account__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_funds_account__fyj_account_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_funds_account__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_funds_account__fyj_edit_userid',type:'string'}},
	{col:{header:'修改人', width:127, sortable:true}, field:{name:'fyj_funds_account__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:147, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_funds_account__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_funds_account__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_funds_account'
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
            var params = 'funid=fyj_funds_account&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_funds_account__fyj_account_id'); 
                var auditing = records[i].get('fyj_funds_account__fyj_auditing');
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