config.eventcfg = {
    //质检按钮
    addProcessQuality: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var fyj_list_id = records[0].get('fyj_quality_process_list__fyj_list_id');
        var fyj_not_num = records[0].get('fyj_quality_process_list__fyj_not_num');
        this.createWindowLocat(fyj_list_id, fyj_not_num,self)
    },
    //创建下达质检数量对话框
    createWindowLocat: function (fyj_list_id, fyj_not_num,self) {
        var self = this;
        var dataForm = new Ext.form.FormPanel({
            id: 'node_doss_depar_form1',
            style: 'padding:5px;',
            border: false,
            frame: false,
            baseCls: 'x-plain',
            items: [{
                    anchor: '100%',
                    border: false,
                    layout: 'column',
                    autoHeight: true,
                    items: [{
                            border: false,
                            columnWidth: 1,
                            layout: 'form',
                            style: 'padding-left:10px;',
                            items: [{
                                    xtype: 'numberfield',
                                    fieldLabel: '下达质检数量',
                                    name: 'fyj_report_num',
                                    anchor: '100%',
                                    value: fyj_not_num
                                }
                            ]
                        }
                    ]
                }
            ]
        });
        //添加缺省值
        var form = dataForm.getForm();
        var self = this;
        //创建对话框
        var win = new Ext.Window({
            title: '提示',
            layout: 'fit',
            width: 300,
            height: 150,
            resizable: false,
            modal: true,
            closeAction: 'close',
            items: [dataForm],

            buttons: [{
                    text: jx.base.ok, //'确定'
                    handler: function () {
                        //数据校验
                        if (!form.isValid()) {
                            JxHint.alert(jx.event.datavalid); //'请确保输入的数据正确完整！'
                            return;
                        }
                        self.exebaoLocat(fyj_list_id, form,self);
                        win.close();
                    }
                }, {
                    text: jx.base.cancel, //'取消'
                    handler: function () {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
    //确定后发送请求
    exebaoLocat: function (planids, form,self) {
        var endcall = function (data) {
            var nodeId = 'fyj_process_quality';
            var pageParam = {
                pageType: 'grid',
                whereSql: 'fyj_process_quality.fyj_quality_id = ?',
                whereValue: data.fyj_quality_id,
                whereType: 'string',
                showType: 'form'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_quality_process_list&eventcode=addProcessQuality&fyj_list_id=' + planids;
        params += JxUtil.getFormValues(form, false);
        Request.postRequest(params, endcall);
    }
}


var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_quality_process_list__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};

var reportClick = function(val, metaData, record) {
     var fyj_report_id = record.get('fyj_quality_process_list__fyj_report_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'11\',\''+fyj_report_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_quality_process_list__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
    if (cols[i].field.name == 'fyj_quality_process_list__fyj_report_code') {
	   cols[i].col.renderer = reportClick;
	}
}